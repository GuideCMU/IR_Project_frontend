import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { defineComponent, ref } from 'vue';
import SearchBar from '../../components/SearchBar.vue';
import App from '../../App.vue';
import axios from 'axios';

// ==========================================
// MOCKS
// ==========================================
vi.mock('axios');

// Mock FolderManager component FIRST (before authStore)
vi.mock('../../components/FolderManager.vue', () => ({
  default: defineComponent({
    name: 'FolderManager',
    template: '<div data-testid="folder-manager"></div>',
    props: ['isOpen'],
    emits: ['close'],
  }),
}));

// Mock the authStore - use factory function to avoid hoisting issues
vi.mock('../../authStore', () => ({
  authStore: {
    token: '',
    username: '',
    get isLoggedIn() {
      return !!this.token;
    },
    login: vi.fn(),
    logout: vi.fn(),
  }
}));

// Import mocked authStore after vi.mock declaration
import { authStore as mockAuthStore } from '../../authStore';

// ==========================================
// COMPONENT TEST 1: SearchBar.vue
// ==========================================
describe('SearchBar.vue - Component Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Search Input & v-model', () => {
    it('should update the search query when typing in the input', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const input = wrapper.find('input');

      // Act
      await input.setValue('pad thai');

      // Assert
      expect(wrapper.vm.query).toBe('pad thai');
    });

    it('should display the typed text in the input field', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const input = wrapper.find('input');

      // Act
      await input.setValue('spicy chicken');

      // Assert
      expect(input.element.value).toBe('spicy chicken');
    });

    it('should clear the input when v-model is set to empty string', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = 'initial text';
      await wrapper.vm.$nextTick();
      wrapper.vm.query = '';
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.find('input').element.value).toBe('');
    });

    it('should handle special characters in search query', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const input = wrapper.find('input');

      // Act
      await input.setValue('panang & curry (spicy)');

      // Assert
      expect(wrapper.vm.query).toBe('panang & curry (spicy)');
    });
  });

  describe('Search Button & Event Emission', () => {
    it('should emit do-search event when Search button is clicked', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      wrapper.vm.query = 'biriyani';

      // Act
      await wrapper.find('button').trigger('click');

      // Assert
      expect(wrapper.emitted('do-search')).toBeTruthy();
      expect(wrapper.emitted('do-search')[0]).toEqual(['biriyani']);
    });

    it('should emit do-search with correct query value', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const testQuery = 'spicy shrimp';

      // Act
      wrapper.vm.query = testQuery;
      await wrapper.find('button').trigger('click');

      // Assert
      const emittedEvents = wrapper.emitted('do-search');
      expect(emittedEvents[0][0]).toBe(testQuery);
    });

    it('should emit do-search event when Enter key is pressed', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      wrapper.vm.query = 'tom yum';

      // Act
      await wrapper.find('input').trigger('keyup.enter');

      // Assert
      expect(wrapper.emitted('do-search')).toBeTruthy();
      expect(wrapper.emitted('do-search')[0]).toEqual(['tom yum']);
    });

    it('should NOT emit do-search if query is empty', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      wrapper.vm.query = '';

      // Act
      await wrapper.find('button').trigger('click');

      // Assert
      expect(wrapper.emitted('do-search')).toBeFalsy();
    });

    it('should NOT emit do-search if query contains only whitespace', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      wrapper.vm.query = '   ';

      // Act
      await wrapper.find('button').trigger('click');

      // Assert
      expect(wrapper.emitted('do-search')).toBeFalsy();
    });

    it('should emit multiple do-search events on multiple searches', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = 'pasta';
      await wrapper.find('button').trigger('click');

      wrapper.vm.query = 'pizza';
      await wrapper.find('button').trigger('click');

      // Assert
      expect(wrapper.emitted('do-search')).toHaveLength(2);
      expect(wrapper.emitted('do-search')[0]).toEqual(['pasta']);
      expect(wrapper.emitted('do-search')[1]).toEqual(['pizza']);
    });
  });

  describe('Suggested Word & Spell Correction', () => {
    it('should display suggestion box when suggestedWord has a value', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.suggestedWord = 'chicken';
      await wrapper.vm.$nextTick();

      // Assert
      const suggestionBox = wrapper.find('[data-testid="suggestion-box"]');
      expect(suggestionBox.exists()).toBe(true);
    });

    it('should NOT display suggestion box when suggestedWord is null', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.suggestedWord = null;
      await wrapper.vm.$nextTick();

      // Assert
      const suggestionBox = wrapper.findAll('div').filter(
        (el) => el.text().includes('Did you mean')
      );
      expect(suggestionBox.length).toBe(0);
    });

    it('should NOT display suggestion box when suggestedWord is empty string', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.suggestedWord = '';
      await wrapper.vm.$nextTick();

      // Assert
      const suggestionBox = wrapper.findAll('div').filter(
        (el) => el.text().includes('Did you mean')
      );
      expect(suggestionBox.length).toBe(0);
    });

    it('should display the suggested word in the correction button', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const suggestedWord = 'spicy';

      // Act
      wrapper.vm.suggestedWord = suggestedWord;
      await wrapper.vm.$nextTick();

      // Assert
      const suggestionButton = wrapper.text();
      expect(suggestionButton).toContain(suggestedWord);
    });

    it('should trigger spell check after 500ms when query changes', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = 'spic';
      await wrapper.vm.$nextTick();
      
      // Wait for the watcher's 500ms timeout
      await new Promise(resolve => setTimeout(resolve, 600));
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.suggestedWord).toBe('spicy');
    });

    it('should suggest chicken when user types "chiken"', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = 'chiken';
      await wrapper.vm.$nextTick();
      
      // Wait for the watcher's 500ms timeout
      await new Promise(resolve => setTimeout(resolve, 600));
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.suggestedWord).toBe('chicken');
    });

    it('should apply correction when suggestion button is clicked', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      const suggestedWord = 'pizza';
      wrapper.vm.suggestedWord = suggestedWord;
      wrapper.vm.query = 'piza';
      await wrapper.vm.$nextTick();

      // Act
      wrapper.vm.applyCorrection();
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.query).toBe(suggestedWord);
      expect(wrapper.vm.suggestedWord).toBeNull();
      expect(wrapper.emitted('do-search')).toBeTruthy();
    });

    it('should clear suggestion when query is updated', async () => {
      // Arrange
      const wrapper = mount(SearchBar);
      wrapper.vm.suggestedWord = 'chicken';

      // Act
      wrapper.vm.query = 'new query';
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.suggestedWord).toBeNull();
    });

    it('should NOT suggest anything for query shorter than 2 characters', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = 'p';
      await wrapper.vm.$nextTick();
      
      // Wait for the watcher's 500ms timeout
      await new Promise(resolve => setTimeout(resolve, 600));
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.suggestedWord).toBeNull();
      
      // Cleanup
      wrapper.unmount();
    });

    it('should NOT suggest anything for empty query', async () => {
      // Arrange
      const wrapper = mount(SearchBar);

      // Act
      wrapper.vm.query = '';
      await wrapper.vm.$nextTick();
      
      // Wait for the watcher's 500ms timeout
      await new Promise(resolve => setTimeout(resolve, 600));
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.vm.suggestedWord).toBeNull();
      
      // Cleanup
      wrapper.unmount();
    });
  });

  describe('Placeholder & UI Elements', () => {
    it('should display the correct placeholder text', () => {
      // Arrange & Act
      const wrapper = mount(SearchBar);
      const input = wrapper.find('input');

      // Assert
      expect(input.attributes('placeholder')).toContain('Search for pad thai');
    });

    it('should have search icon in the input', () => {
      // Arrange & Act
      const wrapper = mount(SearchBar);

      // Assert
      expect(wrapper.text()).toContain('🔍');
    });

    it('should have Search button text', () => {
      // Arrange & Act
      const wrapper = mount(SearchBar);
      const button = wrapper.find('button');

      // Assert
      expect(button.text()).toContain('Search');
    });
  });
});

// ==========================================
// COMPONENT TEST 2: App.vue / Navbar
// ==========================================
describe('App.vue - Navbar UI State Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset token to make isLoggedIn false
    mockAuthStore.token = '';
    mockAuthStore.username = '';
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('Login Button Visibility', () => {
    it('should display Login button when user is NOT logged in', async () => {
      // Arrange
      mockAuthStore.token = '';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });

      // Assert
      const loginLink = wrapper.findAll('a').filter(
        (el) => el.text().includes('LOGIN')
      );
      expect(loginLink.length).toBeGreaterThan(0);
    });

    it('should NOT display Login button when user IS logged in', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_123';
      mockAuthStore.username = 'testuser';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const loginButtons = wrapper.findAll('a').filter(
        (el) => el.text().includes('LOGIN')
      );
      expect(loginButtons.length).toBe(0);
    });
  });

  describe('Register Button Visibility', () => {
    it('should display Register button when user is NOT logged in', async () => {
      // Arrange
      mockAuthStore.token = '';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });

      // Assert
      const registerLink = wrapper.findAll('a').filter(
        (el) => el.text().includes('REGISTER')
      );
      expect(registerLink.length).toBeGreaterThan(0);
    });

    it('should NOT display Register button when user IS logged in', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_456';
      mockAuthStore.username = 'alice';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const registerButtons = wrapper.findAll('a').filter(
        (el) => el.text().includes('REGISTER')
      );
      expect(registerButtons.length).toBe(0);
    });
  });

  describe('User Profile Display', () => {
    it('should display user profile when logged in', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_789';
      mockAuthStore.username = 'johndoe';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      expect(wrapper.text()).toContain('johndoe');
    });

    it('should NOT display user profile when NOT logged in', async () => {
      // Arrange
      mockAuthStore.token = '';
      mockAuthStore.username = '';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const navContent = wrapper.find('nav').text();
      expect(navContent).not.toContain('johndoe');
    });

    it('should display first character of username in avatar', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_alice';
      mockAuthStore.username = 'alice';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const avatar = wrapper.find(
        '.w-8.h-8.rounded-full.bg-stone-800'
      );
      expect(avatar.text()).toBe('a');
    });
  });

  describe('Logout Button', () => {
    it('should display Logout button only when logged in', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_logout';
      mockAuthStore.username = 'testuser';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const logoutButton = wrapper.findAll('button').filter(
        (el) => el.text() === '🚪' || el.html().includes('🚪')
      );
      expect(logoutButton.length).toBeGreaterThan(0);
    });

    it('should NOT display Logout button when NOT logged in', async () => {
      // Arrange
      mockAuthStore.token = '';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const logoutButton = wrapper.findAll('button').filter(
        (el) => el.html().includes('🚪')
      );
      expect(logoutButton.length).toBe(0);
    });

    it('should call logout when Logout button is clicked', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_bob';
      mockAuthStore.username = 'bob';

      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Act
      const logoutButtons = wrapper.findAll('button').filter(
        (el) => el.html().includes('🚪')
      );
      if (logoutButtons.length > 0) {
        await logoutButtons[0].trigger('click');
      }

      // Assert
      expect(mockAuthStore.logout).toHaveBeenCalled();
    });
  });

  describe('Collections Button', () => {
    it('should display Collections button only when logged in', async () => {
      // Arrange
      mockAuthStore.token = 'valid_token_collections';
      mockAuthStore.username = 'testuser';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const collectionsButton = wrapper.findAll('button').filter(
        (el) => el.html().includes('🔖')
      );
      expect(collectionsButton.length).toBeGreaterThan(0);
    });

    it('should NOT display Collections button when NOT logged in', async () => {
      // Arrange
      mockAuthStore.token = '';

      // Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: true,
            RouterView: true,
            FolderManager: true,
          },
        },
      });
      await wrapper.vm.$nextTick();

      // Assert
      const collectionsButton = wrapper.findAll('button').filter(
        (el) => el.html().includes('🔖')
      );
      expect(collectionsButton.length).toBe(0);
    });
  });

  describe('Branding & Header', () => {
    it('should display Gourmet branding in navbar', () => {
      // Arrange & Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });

      // Assert
      expect(wrapper.text()).toContain('Gourmet');
    });

    it('should display cooking emoji in brand logo', () => {
      // Arrange & Act
      const wrapper = mount(App, {
        global: {
          stubs: {
            RouterLink: {
              template: '<a><slot /></a>',
              props: ['to'],
            },
            RouterView: true,
            FolderManager: true,
          },
        },
      });

      // Assert
      expect(wrapper.find('nav').text()).toContain('🍳');
    });
  });
});

// ==========================================
// INTEGRATION TEST: Empty Data Scenarios
// ==========================================
describe('Empty Data & Edge Cases', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should handle empty search query gracefully', async () => {
    // Arrange
    const wrapper = mount(SearchBar);

    // Act
    wrapper.vm.query = '';
    await wrapper.find('button').trigger('click');

    // Assert
    expect(wrapper.emitted('do-search')).toBeFalsy();
  });

  it('should handle empty username in auth store', async () => {
    // Arrange
    mockAuthStore.token = 'valid_token_edge';
    mockAuthStore.username = '';

    // Act
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterLink: true,
          RouterView: true,
          FolderManager: true,
        },
      },
    });
    await wrapper.vm.$nextTick();

    // Assert - Should not crash
    expect(wrapper.exists()).toBe(true);
  });

  it('should handle null suggestedWord', async () => {
    // Arrange
    const wrapper = mount(SearchBar);

    // Act
    wrapper.vm.suggestedWord = null;
    await wrapper.vm.$nextTick();

    // Assert
    const suggestionBoxes = wrapper.findAll('div').filter(
      (el) => el.text().includes('Did you mean')
    );
    expect(suggestionBoxes.length).toBe(0);
  });
});
